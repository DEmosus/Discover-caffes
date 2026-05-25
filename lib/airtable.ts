import { AirtableRecord } from "@/types";
import Airtable, { FieldSet, Record, Records } from "airtable";

const base = new Airtable({
  apiKey: process.env.AIRTABLE_ACCESS_KEY,
}).base(process.env.AIRTABLE_BASE_KEY!);

export const table = base("cafés");

const getMinifiedRecord = (record: Record<FieldSet>): AirtableRecord => ({
  recordId: record.id,
  ...(record.fields as Omit<AirtableRecord, "recordId">),
});

export const getMinifiedRecords = (
  records: Records<FieldSet>,
): AirtableRecord[] => records.map(getMinifiedRecord);

export const findRecordByFilter = async (
  id: string,
): Promise<AirtableRecord[]> => {
  const records = await table
    .select({ filterByFormula: `id="${id}"` })
    .firstPage();
  return getMinifiedRecords(records);
};
