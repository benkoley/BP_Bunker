export interface Blueprint {
    id: number
    name: string
    grid_row: number
    grid_col: number
    sort_index: number
    active: boolean
    created_at: string
    // Enriched Data
    item_type?: string
    recipe_materials?: { name: string; count: number }[]
    drop_location?: string
    description?: string
}

export interface UserBlueprint {
    user_id: string
    blueprint_id: number
    owned: boolean
    extras: number
    updated_at: string
}

export interface Profile {
    id: string
    display_name: string | null
    arc_raiders_name: string | null
    group_id: string | null
    created_at: string
}

export interface Group {
    id: string
    name: string
    invite_code: string
    created_at: string
}
