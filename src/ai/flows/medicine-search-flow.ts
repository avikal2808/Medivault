'use server';
/**
 * @fileOverview A flow for searching for medicine information.
 *
 * - searchMedicine - A function that searches for medicine information.
 * - MedicineSearchInput - The input type for the searchMedicine function.
 * - MedicineInfo - The return type for the searchMedicine function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MedicineSearchInputSchema = z.object({
  query: z.string().describe('The name of the medicine to search for.'),
});

export type MedicineSearchInput = z.infer<typeof MedicineSearchInputSchema>;

const MedicineInfoSchema = z.object({
    name: z.string().describe('The brand or generic name of the medicine.'),
    description: z.string().describe('A brief description of what the medicine is used for.'),
    dosage: z.string().describe('Typical dosage information.'),
    sideEffects: z.array(z.string()).describe('A list of common side effects.'),
});

export type MedicineInfo = z.infer<typeof MedicineInfoSchema>;

// This is a mock database. In a real application, you would connect to a real
// medical API or a secure database.
const MOCK_DB: Record<string, MedicineInfo> = {
    "ibuprofen": {
      name: 'Ibuprofen',
      description: 'A nonsteroidal anti-inflammatory drug (NSAID) used for treating pain, fever, and inflammation.',
      dosage: '200-400 mg every 4-6 hours as needed. Do not exceed 1200 mg in 24 hours unless directed by a doctor.',
      sideEffects: ['Upset stomach', 'Nausea', 'Heartburn', 'Headache', 'Dizziness'],
    },
    "lisinopril": {
      name: 'Lisinopril',
      description: 'An ACE inhibitor used to treat high blood pressure (hypertension) and heart failure.',
      dosage: 'Initial dose is 10 mg once daily. Maintenance dose is usually 20-40 mg per day.',
      sideEffects: ['Dizziness', 'Lightheadedness', 'Headache', 'Dry cough'],
    },
     "metformin": {
      name: 'Metformin',
      description: 'An oral medication used to treat type 2 diabetes by controlling blood sugar levels.',
      dosage: 'Typically started at 500 mg once or twice a day. The dose may be increased gradually. Maximum dose is usually 2550 mg per day.',
      sideEffects: ['Nausea', 'Vomiting', 'Stomach upset', 'Diarrhea', 'Metallic taste in mouth'],
    },
    "amoxicillin": {
        name: "Amoxicillin",
        description: "A penicillin antibiotic that fights bacteria. Used to treat many different types of infection caused by bacteria, such as tonsillitis, bronchitis, pneumonia, and infections of the ear, nose, throat, skin, or urinary tract.",
        dosage: "Adults: 250 mg to 500 mg every 8 hours, or 500 mg to 875 mg every 12 hours, depending on the infection.",
        sideEffects: ["Nausea", "vomiting", "diarrhea", "rash", "headache"]
    }
};


export async function searchMedicine(input: MedicineSearchInput): Promise<MedicineInfo | null> {
  return medicineSearchFlow(input);
}

const medicineSearchFlow = ai.defineFlow(
  {
    name: 'medicineSearchFlow',
    inputSchema: MedicineSearchInputSchema,
    outputSchema: z.nullable(MedicineInfoSchema),
  },
  async (input) => {
    // In a real application, this is where you would call a medical API.
    // For this example, we'll perform a simple case-insensitive search
    // on our mock database.
    console.log(`Searching for medicine: ${input.query}`);
    const queryLower = input.query.toLowerCase();
    
    // In a real application, you might use a tool to call an external API
    // const result = await medicineSearchTool({query: queryLower});
    
    if (MOCK_DB[queryLower]) {
        return MOCK_DB[queryLower];
    }

    // A more advanced implementation might use a fuzzy search or an LLM
    // to find the best match.
    const bestMatch = Object.keys(MOCK_DB).find(key => key.includes(queryLower));

    if (bestMatch) {
        return MOCK_DB[bestMatch];
    }
    
    return null;
  }
);
