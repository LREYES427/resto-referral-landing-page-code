import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://wamkjpdbflodpuyfisbm.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImMzYjhjYjczLTQxZWUtNDBiNy05YzYxLWY0OTFlY2M4ZjcxMSJ9.eyJwcm9qZWN0SWQiOiJ3YW1ranBkYmZsb2RwdXlmaXNibSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc2MjQ2NDU1LCJleHAiOjIwOTE2MDY0NTUsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.ui8zNZb__C202gx4U6SSnfJuyZUtQKQ9NodwqeZ2YxU';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };