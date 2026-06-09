/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

export default function ProfileImage() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl flex flex-col items-center justify-center">
      {!hasError ? (
        <img
          src="/profile.png"
          alt="Shaik Masood Portrait"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 to-slate-950/90" />
          <div className="relative z-10 w-24 h-24 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-4xl font-display font-black bg-gradient-to-tr from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            SM
          </div>
          <p className="relative z-10 text-xs font-mono text-cyan-400 mt-4 font-semibold uppercase tracking-wider font-bold">
            PROFILE STANDBY
          </p>
          <p className="relative z-10 text-[10px] font-mono text-slate-500 max-w-xs mt-2 px-2">
            Loads automatically when <span className="text-zinc-300">profile.png</span> is placed in the public folder.
          </p>
        </div>
      )}
    </div>
  );
}
