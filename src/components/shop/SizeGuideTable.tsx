import React from 'react';
import styles from './SizeGuideTable.module.css';

export interface SizeGuideData {
  size: string;
  waist: string;
  rise: string;
  thigh: string;
  knee: string;
  legOpening: string;
  outseam: string;
}

export interface SizeGuideTableProps {
  data: SizeGuideData[];
  unit?: 'cm' | 'inches';
}

export const SizeGuideTable: React.FC<SizeGuideTableProps> = ({
  data,
  unit = 'cm',
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.header}>Size</th>
              <th className={styles.header}>Waist ({unit})</th>
              <th className={styles.header}>Rise ({unit})</th>
              <th className={styles.header}>Thigh ({unit})</th>
              <th className={styles.header}>Knee ({unit})</th>
              <th className={styles.header}>Leg Opening ({unit})</th>
              <th className={styles.header}>Outseam ({unit})</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.size} className={styles.row}>
                <td className={styles.cell}>{row.size}</td>
                <td className={styles.cell}>{row.waist}</td>
                <td className={styles.cell}>{row.rise}</td>
                <td className={styles.cell}>{row.thigh}</td>
                <td className={styles.cell}>{row.knee}</td>
                <td className={styles.cell}>{row.legOpening}</td>
                <td className={styles.cell}>{row.outseam}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
