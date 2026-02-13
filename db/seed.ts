import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials in .env.local')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
    const filePath = path.join(process.cwd(), 'data', 'blueprints.json')
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const blueprints = JSON.parse(fileContent)

    console.log(`Seeding ${blueprints.length} blueprints...`)

    const { error } = await supabase
        .from('blueprints')
        .upsert(blueprints, { onConflict: 'id' })

    if (error) {
        console.error('Error seeding blueprints:', error)
    } else {
        console.log('Blueprints seeded successfully!')
    }
}

seed()
