import { useLanguage } from '../context/LanguageContext'
import type { TableBlock } from '../types/plan'

export function DataTable({ block }: { block: TableBlock }) {
  const { t } = useLanguage()

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {block.headers.map((header, i) => (
              <th key={i}>{t(header)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, ri) => (
            <tr key={ri}>
              {row.cells.map((cell, ci) => (
                <td key={ci}>{t(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
