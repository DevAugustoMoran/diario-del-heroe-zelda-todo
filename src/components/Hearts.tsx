/** Barra de corazones que representa el porcentaje de tareas completadas. */
const Hearts: React.FC<{ percent: number; total?: number }> = ({ percent, total = 10 }) => {
  const filled = Math.round((percent / 100) * total);
  return (
    <div className="hearts" aria-label={`${percent}% completado`} role="img">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < filled ? 'heart h-full' : 'heart h-off'}>♥</span>
      ))}
    </div>
  );
};
export default Hearts;
