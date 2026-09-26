import { confusionMatrix } from "@/data/metrics";
import { CLASS_SHORT } from "@/data/classes";

export function ConfusionMatrix() {
  const { matrix, labels, n, accuracy } = confusionMatrix;
  const max = Math.max(...matrix.flat());

  return (
    <div className="surface overflow-x-auto rounded-xl p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg text-ink">Confusion matrix</h3>
        <p className="text-sm text-mute">
          Rapid test n={n} · Acc {accuracy.toFixed(1)}%
        </p>
      </div>
      <table className="mx-auto border-separate border-spacing-1 text-center text-xs sm:text-sm">
        <thead>
          <tr>
            <th className="p-2 text-mute font-normal" />
            {labels.map((l) => (
              <th key={l} className="p-2 font-medium text-mute">
                {CLASS_SHORT[l]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, i) => (
            <tr key={labels[i]}>
              <th className="p-2 text-left font-medium text-mute">{CLASS_SHORT[labels[i]]}</th>
              {row.map((v, j) => {
                const intensity = v / max;
                const diag = i === j;
                return (
                  <td key={`${i}-${j}`}>
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-md tabular-nums sm:h-14 sm:w-14"
                      style={{
                        backgroundColor: diag
                          ? `rgba(34, 211, 238, ${0.15 + intensity * 0.55})`
                          : `rgba(148, 163, 184, ${0.06 + intensity * 0.35})`,
                        color: intensity > 0.55 ? "#f8fafc" : "#cbd5e1",
                      }}
                    >
                      {v}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-center text-[11px] text-mute">
        Rows = true label · Columns = predicted · Project evaluation figure
      </p>
    </div>
  );
}
