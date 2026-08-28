import { useState } from 'react';

export default function DisclaimerBanner() {
  const [accepted, setAccepted] = useState(false);

  if (accepted) return null;

  return (
    <div className="bg-earth-dark text-white text-sm py-3 px-4 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <p className="flex-1">
          <strong>Important:</strong> This site documents personal experience and allegations, published in the public interest.
          {' '}
          <a href="#full-disclaimer" className="underline hover:text-ochre-light font-medium">
            Full legal disclaimer
          </a>{' '}
          applies. <strong>Not legal advice.</strong> All matters presented are fair comment on a matter of public interest.
        </p>
        <button
          onClick={() => setAccepted(true)}
          className="bg-ochre hover:bg-ochre-light px-6 py-1.5 rounded-lg font-bold transition-all shadow-md cursor-pointer text-white"
        >
          I Understand
        </button>
      </div>
    </div>
  );
}
