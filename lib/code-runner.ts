const JUDGE0_API = 'https://ce.judge0.com/submissions?wait=true';

const LANGUAGE_MAP: Record<string, number> = {
  python: 71,     // Python 3
  java: 62,       // OpenJDK 13
  cpp: 54,        // GCC 9.2.0
  javascript: 63, // Node.js 12.14.0
};

async function runRemote(code: string, language: string): Promise<string> {
  const languageId = LANGUAGE_MAP[language];
  if (!languageId) {
    return `❌ Unsupported language for remote execution: ${language}`;
  }

  let codeToExecute = code;

  // Add common headers for C++ if missing
  if (language === 'cpp' && !code.includes('#include')) {
    codeToExecute = `#include <bits/stdc++.h>\nusing namespace std;\n\n` + codeToExecute;
  }

  try {
    const response = await fetch(JUDGE0_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source_code: codeToExecute,
        language_id: languageId,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || `Judge0 API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Status handling
    if (data.status?.id > 3) { // 3 is Accepted, higher is error
      return `❌ ${data.status.description.toUpperCase()}:\n${data.stderr || data.compile_output || 'Unknown error'}`;
    }

    if (data.stderr) {
      return `❌ RUNTIME ERROR:\n${data.stderr}`;
    }

    if (data.compile_output) {
      return `❌ COMPILE ERROR:\n${data.compile_output}`;
    }

    return data.stdout || '✅ Execution complete (no output)';
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return `❌ REMOTE EXECUTION ERROR: ${errorMsg}`;
  }
}

/**
 * Runs code as written: JavaScript in the browser, other languages on Judge0.
 * Callers add their own test lines first (Interview Prep injects its examples
 * in lib/google/runner.ts; the Practice Lab runs the code untouched).
 */
export async function runCode(code: string, language: string): Promise<string> {
  if (language !== 'javascript') {
    return runRemote(code, language);
  }

  const logs: string[] = [];
  const originalLog = console.log;
  const originalError = console.error;

  console.log = (...args) => {
    logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
    originalLog(...args);
  };
  console.error = (...args) => {
    logs.push('❌ ERROR: ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
    originalError(...args);
  };

  try {
    const execute = new Function(code);
    execute();
    return logs.join('\n') || '✅ Execution complete (no console.log output)';
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return logs.join('\n') + `\n❌ RUNTIME ERROR: ${errorMsg}`;
  } finally {
    console.log = originalLog;
    console.error = originalError;
  }
}
