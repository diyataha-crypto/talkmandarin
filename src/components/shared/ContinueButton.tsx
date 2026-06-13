import { Button } from './Button';

interface ContinueButtonProps {
  onClick: () => void;
  label?: string;
}

/**
 * Shared "advance to next card" affordance shown once a card's
 * interaction is complete. Large tap target for the young-child persona.
 */
export function ContinueButton({ onClick, label = 'Continue' }: ContinueButtonProps) {
  return (
    <Button color="green" onClick={onClick}>
      {label}
    </Button>
  );
}
