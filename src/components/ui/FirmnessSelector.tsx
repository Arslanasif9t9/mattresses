import { motion } from 'framer-motion';

interface FirmnessSelectorProps {
  selected: string;
  onChange: (value: string) => void;
}

const firmnesses = [
  { id: 'soft', label: 'Soft', emoji: '☁️', description: 'Cloud-like comfort' },
  { id: 'medium', label: 'Medium', emoji: '🌙', description: 'Balanced support' },
  { id: 'extra-firm', label: 'Extra Firm', emoji: '🏔️', description: 'Maximum support' },
];

export const FirmnessSelector = ({ selected, onChange }: FirmnessSelectorProps) => {
  return (
    <div className="space-y-4">
      <h3 className="font-serif text-lg font-semibold">Select Firmness</h3>
      <div className="flex gap-4">
        {firmnesses.map((firmness) => (
          <motion.button
            key={firmness.id}
            onClick={() => onChange(firmness.id)}
            className={`flex-1 p-4 rounded-xl border-2 transition-all ${
              selected === firmness.id
                ? 'border-gold bg-gold/10'
                : 'border-border hover:border-gold/50'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-3xl mb-2 block">{firmness.emoji}</span>
            <span className="font-semibold block">{firmness.label}</span>
            <span className="text-xs text-muted-foreground">{firmness.description}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
