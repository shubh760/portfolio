import { useEffect, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Search } from 'lucide-react';
import { caseStudies, navLinks, profile, resumeFilename, resumeUrl } from '../data/portfolio';
import { useCopy } from '../utils/useCopy';
import { useModal } from '../utils/useModal';

interface PaletteActions {
  onClose: () => void;
  onJump: (id: string) => void;
  onOpenCase: (index: number) => void;
}

interface Command {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

const emailHint = { idle: profile.email, copied: 'Copied', failed: 'Copy blocked by the browser' };
const downloadResume = () => {
  const link = document.createElement('a');
  link.href = resumeUrl;
  link.download = resumeFilename;
  document.body.appendChild(link);
  link.click();
  link.remove();
};

function Palette({ onClose, onJump, onOpenCase }: PaletteActions) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const { state, copy } = useCopy(profile.email);

  const commands: Command[] = [
    ...navLinks.map((link) => ({
      id: `go-${link.id}`,
      label: link.id === 'capabilities' ? 'Technical specifications' : link.label,
      hint: 'Go to section',
      run: () => onJump(link.id),
    })),
    ...caseStudies.map((study, index) => ({
      id: `case-open-${study.id}`,
      label: study.name,
      hint: `Case study ${study.index}`,
      run: () => onOpenCase(index),
    })),
    {
      id: 'magiquip-site',
      label: 'Visit Magiquip',
      hint: 'magiquip.com',
      run: () => {
        onClose();
        window.open(profile.magiquip, '_blank', 'noopener,noreferrer');
      },
    },
    { id: 'copy-email', label: 'Copy email', hint: emailHint[state], run: copy },
    {
      id: 'resume',
      label: 'Download resume',
      hint: 'PDF',
      run: () => {
        onClose();
        downloadResume();
      },
    },
  ];

  const needle = query.trim().toLowerCase();
  const results = commands.filter((command) =>
    `${command.label} ${command.hint}`.toLowerCase().includes(needle),
  );
  const current = results[Math.min(selected, results.length - 1)];

  const currentId = current?.id;

  useEffect(() => {
    if (!currentId) return;
    document.getElementById(currentId)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [currentId]);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || results.length === 0) return;
    const at = results.indexOf(current);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelected((at + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelected((at - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      current.run();
    }
  };

  return (
    <>
      <div className="palette-search">
        <Search size={20} strokeWidth={1.5} aria-hidden="true" />
        <input
          type="text"
          role="combobox"
          aria-label="Search commands"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-autocomplete="list"
          aria-activedescendant={current?.id}
          autoComplete="off"
          spellCheck={false}
          placeholder="Section, case or action"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          onKeyDown={onKeyDown}
        />
      </div>
      <div id="palette-list" className="palette-list" role="listbox" aria-label="Commands">
        {results.map((command) => (
          <div
            key={command.id}
            id={command.id}
            role="option"
            aria-selected={command === current}
            onPointerMove={() => setSelected(results.indexOf(command))}
            onClick={command.run}
          >
            <span>{command.label}</span>
            <span>{command.hint}</span>
          </div>
        ))}
      </div>
      <p className="palette-status" role="status">
        {results.length === 0
          ? 'Nothing matches. Try a case name or “email”.'
          : state === 'copied'
            ? 'Email address copied.'
            : state === 'failed'
              ? `Copy was blocked. The address is ${profile.email}`
              : ''}
      </p>
    </>
  );
}

export default function CmdKDialog({ open, ...actions }: PaletteActions & { open: boolean }) {
  const { ref, onPointerDown, onPointerUp } = useModal(open);

  return (
    <dialog
      ref={ref}
      className="palette"
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-label="Command palette"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onClose={actions.onClose}
    >
      {open && <Palette {...actions} />}
    </dialog>
  );
}
