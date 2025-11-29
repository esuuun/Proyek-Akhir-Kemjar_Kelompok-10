import { NextResponse } from 'next/server';
import { exec, execFile } from 'child_process';
import { LogEntry } from '../../../types';
import os from 'os';

export async function POST(request: Request) {
  const { ip, isSecure } = await request.json();
  const logs: LogEntry[] = [];
  const timestamp = new Date().toLocaleTimeString();
  const isWindows = os.platform() === 'win32';
  const pingCmd = isWindows ? 'ping' : 'ping';
  const pingArgs = isWindows ? ['-n', '2'] : ['-c', '2'];

  if (isSecure) {
    // Secure: Input validation
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    if (!ipRegex.test(ip)) {
      logs.push({ timestamp, type: 'ERROR', message: 'Input Validation Failed', details: 'Only IPv4 addresses allowed.' });
      return NextResponse.json({
        success: false,
        output: "Error: Invalid IP address format.",
        logs
      });
    }

    const command = `${pingCmd} ${pingArgs.join(' ')} ${ip}`;
    logs.push({ timestamp, type: 'SHELL', message: 'Executing Safe Command', details: command });

    return new Promise((resolve) => {
      execFile(pingCmd, [...pingArgs, ip], (error, stdout, stderr) => {
        resolve(NextResponse.json({
          success: true,
          output: stdout || stderr,
          logs
        }));
      });
    });

  } else {
    // Vulnerable: Concatenation
    // We adapt the command for the OS to ensure the 'ping' part works, 
    // but the injection vulnerability remains the same.
    const command = `${pingCmd} ${pingArgs.join(' ')} ${ip}`;
    logs.push({ timestamp, type: 'SHELL', message: 'Executing Shell Command', details: command });

    return new Promise((resolve) => {
      exec(command, (error, stdout, stderr) => {
        // In a real scenario, error might be thrown if the command fails (e.g. exit code 1)
        // but stdout might still have content.
        resolve(NextResponse.json({
          success: true,
          output: stdout || stderr || error?.message || '',
          logs
        }));
      });
    });
  }
}
