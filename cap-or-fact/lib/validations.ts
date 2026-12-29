import { z } from 'zod';
export const claimSchema = z.object({ claim:z.string().min(12,'Please enter at least 12 characters.').max(2000,'Keep your claim under 2,000 characters.') });
export const contactSchema = z.object({name:z.string().min(2),email:z.string().email(),subject:z.string().min(3),message:z.string().min(10)});
export const appealSchema = z.object({name:z.string().min(2),email:z.string().email(),reason:z.string().min(20,'Please explain your appeal in at least 20 characters.')});
