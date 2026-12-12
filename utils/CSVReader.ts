import { test } from '@playwright/test';
import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';
import { resolve } from 'path';

const filePath = resolve(__dirname, '../data/testdata.csv');

export function getData(column: string): string {
    const testName = test.info().title;

    const rows = parse<Record<string, string>>(readFileSync(filePath), {
        columns: true,
        skip_empty_lines: true,
        relax_column_count_less: true,
    });

    const row = rows.find((item) => item.testCase === testName);
    if (!row) {
        throw new Error(`Test "${testName}" not found in ${filePath}`);
    }

    const value = row[column];
    if (typeof value !== 'string') {
        throw new Error(`Column "${column}" is missing for test "${testName}" in ${filePath}`);
    }

    return value;
}