import React from 'react';
import { AlertCircle } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 flex items-start space-x-3 text-amber-200 text-xs">
      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-amber-300">Aviso legal de uso educacional:</span> As informações disponibilizadas neste painel são obtidas de dados públicos abertos (BCB e FRED) e destinam-se exclusivamente a fins informativos e educacionais. <strong className="text-amber-100 font-semibold">Não constituem conselho ou recomendação de investimento.</strong>
      </div>
    </div>
  );
};
