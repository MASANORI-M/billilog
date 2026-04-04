import { File, Paths } from 'expo-file-system/next';
import * as Sharing from 'expo-sharing';
import { getDatabase } from '@/lib/db';
import { SHOT_TYPE_LABELS } from '@/constants/shot-types';

interface CsvRow {
  date: string;
  session_id: string;
  position_name: string;
  shot_types: string;
  difficulty: number;
  result: number;
}

/**
 * 練習記録をCSVファイルとして生成し、共有シートを開く
 */
export async function exportCsv(dateFrom?: string, dateTo?: string): Promise<void> {
  const db = await getDatabase();

  let sql = `
    SELECT
      s.date,
      s.id AS session_id,
      p.name AS position_name,
      p.shot_types,
      p.difficulty,
      a.result
    FROM attempts a
    JOIN sessions s ON s.id = a.session_id
    JOIN positions p ON p.id = a.position_id
  `;
  const params: string[] = [];

  if (dateFrom) {
    sql += ' WHERE s.date >= ?';
    params.push(dateFrom);
    if (dateTo) {
      sql += ' AND s.date <= ?';
      params.push(dateTo);
    }
  } else if (dateTo) {
    sql += ' WHERE s.date <= ?';
    params.push(dateTo);
  }

  sql += ' ORDER BY s.date ASC, a.created_at ASC';

  const rows = await db.getAllAsync<CsvRow>(sql, params);

  if (rows.length === 0) {
    throw new Error('エクスポートするデータがありません');
  }

  // CSV生成
  const header = '日付,セッションID,配置名,ショット種別,難易度,結果';
  const lines = rows.map((row) => {
    const shotTypes: string[] = JSON.parse(row.shot_types);
    const shotTypeLabels = shotTypes
      .map((st) => SHOT_TYPE_LABELS[st as keyof typeof SHOT_TYPE_LABELS] ?? st)
      .join('／');

    return [
      row.date,
      row.session_id,
      escapeCsvField(row.position_name),
      escapeCsvField(shotTypeLabels),
      row.difficulty,
      row.result === 1 ? '成功' : '失敗',
    ].join(',');
  });

  // UTF-8 BOM + CSV
  const bom = '\uFEFF';
  const csvContent = bom + header + '\n' + lines.join('\n') + '\n';

  // ファイル書き込み
  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const fileName = `billilog_${dateStr}.csv`;
  const file = new File(Paths.cache, fileName);
  file.write(csvContent);

  // 共有シートを開く
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, {
      mimeType: 'text/csv',
      UTI: 'public.comma-separated-values-text',
    });
  } else {
    throw new Error('この端末では共有機能が利用できません');
  }
}

/** CSVフィールドのエスケープ（カンマ・ダブルクォート・改行を含む場合） */
function escapeCsvField(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
