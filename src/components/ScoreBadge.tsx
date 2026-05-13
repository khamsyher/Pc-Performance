import type { FC } from 'react';

interface Props {
  score: number;
}

/**
 * Tier badge — Elite / Enthusiast / High / Mid / Budget / Entry.
 * Color and label derived from the 0–100 score.
 */
const ScoreBadge: FC<Props> = ({ score }) => {
  let label = 'Entry';
  let color = 'from-slate-500 to-slate-600';

  if (score >= 90) { label = 'Elite'; color = 'from-fuchsia-500 to-pink-500'; }
  else if (score >= 75) { label = 'Enthusiast'; color = 'from-purple-500 to-indigo-500'; }
  else if (score >= 60) { label = 'High'; color = 'from-indigo-500 to-cyan-500'; }
  else if (score >= 45) { label = 'Mid'; color = 'from-cyan-500 to-teal-500'; }
  else if (score >= 30) { label = 'Budget'; color = 'from-amber-500 to-orange-500'; }

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r ${color} text-white shadow-lg`}>
      {label}
    </span>
  );
};

export default ScoreBadge;
