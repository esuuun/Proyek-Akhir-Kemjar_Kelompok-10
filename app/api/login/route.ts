import { NextResponse } from "next/server";
import pool from "../../../lib/db";
import { LogEntry } from "../../../types";

export async function POST(request: Request) {
  const { username, password, isSecure } = await request.json();
  const logs: LogEntry[] = [];
  const timestamp = new Date().toLocaleTimeString();

  try {
    const client = await pool.connect();
    let result;

    try {
      if (isSecure) {
        const query =
          "SELECT * FROM users WHERE username = $1 AND password = $2";
        logs.push({
          timestamp,
          type: "QUERY",
          message: "Executing Parameterized Query",
          details: query,
        });

        result = await client.query(query, [username, password]);
      } else {
        // VULNERABLE: Direct string concatenation
        const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
        logs.push({
          timestamp,
          type: "QUERY",
          message: "Executing Raw SQL Query",
          details: query,
        });

        result = await client.query(query);
      }

      if (result.rows.length > 0) {
        return NextResponse.json({
          success: true,
          output: `Welcome back, ${result.rows[0].username}.`,
          data: result.rows[0],
          logs,
        });
      } else {
        logs.push({
          timestamp,
          type: "ERROR",
          message: "Query returned 0 rows.",
        });
        return NextResponse.json({
          success: false,
          output: "Invalid credentials.",
          logs,
        });
      }
    } finally {
      client.release();
    }
  } catch (error: any) {
    logs.push({
      timestamp,
      type: "ERROR",
      message: "Database Error",
      details: error.message,
    });
    return NextResponse.json({
      success: false,
      output: "Database error occurred.",
      logs,
    });
  }
}
