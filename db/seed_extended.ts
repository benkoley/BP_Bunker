import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const blueprints = [
    {
        id: 1,
        name: "Bettina",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Advanced Mechanical Components", count: 3 },
            { name: "Heavy Gun Parts", count: 3 },
            { name: "Canister", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Heavy ammo auto rifle.",
        grid_row: 1, grid_col: 1, sort_index: 1
    },
    {
        id: 2,
        name: "Blue Light Stick",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Chemicals", count: 3 }
        ],
        drop_location: "Random drop",
        description: "A stick that lights the area without giving away your position.",
        grid_row: 1, grid_col: 2, sort_index: 2
    },
    {
        id: 3,
        name: "Aphelion",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Magnetic Accelerator", count: 3 },
            { name: "Complex Gun Parts", count: 3 },
            { name: "Matriarch Reactor", count: 1 }
        ],
        drop_location: "Random drop on Stella Montis",
        description: "Legendary battle rifle, shooting two bullets at a time.",
        grid_row: 1, grid_col: 3, sort_index: 3
    },
    {
        id: 4,
        name: "Combat Mk. 3 (Flanking)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Epic Augment, making the hand cannon and pistols swap faster.",
        grid_row: 1, grid_col: 4, sort_index: 4
    },
    {
        id: 5,
        name: "Combat Mk. 3 (Aggressive)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Epic Augment, which restores your HP very slowly.",
        grid_row: 1, grid_col: 5, sort_index: 5
    },
    {
        id: 6,
        name: "Complex Gun Parts",
        item_type: "Material",
        recipe_materials: [
            { name: "Light Gun Parts", count: 2 },
            { name: "Medium Gun Parts", count: 2 },
            { name: "Heavy Gun Parts", count: 2 }
        ],
        drop_location: "Random drop",
        description: "Parts that allow crafting of Legendary weapons.",
        grid_row: 1, grid_col: 6, sort_index: 6
    },
    {
        id: 7,
        name: "Fireworks Box",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Explosive Compound", count: 1 },
            { name: "Pop Trigger", count: 3 }
        ],
        drop_location: "Random drop during Cold Snap",
        description: "Just for funsies. Shoots fireworks into the sky when installed.",
        grid_row: 1, grid_col: 7, sort_index: 7
    },
    {
        id: 8,
        name: "Gas Mine",
        item_type: "Mine",
        recipe_materials: [
            { name: "Chemicals", count: 4 },
            { name: "Rubber Parts", count: 2 }
        ],
        drop_location: "Random drop",
        description: "When used, drains Raider’s stamina.",
        grid_row: 1, grid_col: 8, sort_index: 8
    },
    {
        id: 9,
        name: "Green Light Stick",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Chemicals", count: 3 }
        ],
        drop_location: "Random drop",
        description: "A stick that lights the area without giving away your position.",
        grid_row: 1, grid_col: 9, sort_index: 9
    },
    {
        id: 10,
        name: "Pulse Mine",
        item_type: "Mine",
        recipe_materials: [
            { name: "Crude Explosives", count: 1 },
            { name: "Wires", count: 1 }
        ],
        drop_location: "Random drop",
        description: "When triggered, it jumps up and pushes back everything around it.",
        grid_row: 1, grid_col: 10, sort_index: 10
    },
    {
        id: 11,
        name: "Seeker Grenade",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Crude Explosives", count: 1 },
            { name: "ARC Alloy", count: 2 }
        ],
        drop_location: "Random drop",
        description: "Basically a tiny Wolfpack. Self-targeting grenade that attacks ARCs only.",
        grid_row: 2, grid_col: 1, sort_index: 11
    },
    {
        id: 12,
        name: "Looting Mk. 3 (Survivor)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Epic Augment, which lets you regenerate 75% of your downed HP.",
        grid_row: 2, grid_col: 2, sort_index: 12
    },
    {
        id: 13,
        name: "Angled Grip II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Duct Tape", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Reduces horizontal recoil by 30%",
        grid_row: 2, grid_col: 3, sort_index: 13
    },
    {
        id: 14,
        name: "Angled Grip III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Duct Tape", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Reduces horizontal recoil by 40% while increasing the ADS time by 30%",
        grid_row: 2, grid_col: 4, sort_index: 14
    },
    {
        id: 15,
        name: "Hullcracker",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Magnetic Accelerator", count: 1 },
            { name: "Heavy Gun Parts", count: 3 },
            { name: "Exodus Modules", count: 1 }
        ],
        drop_location: "“Major’s Footlocker” quest reward",
        description: "One of the few ARC Raiders quest blueprints. Epic grenade launcher that does serious damage to ARCs only.",
        grid_row: 2, grid_col: 5, sort_index: 15
    },
    {
        id: 16,
        name: "Launcher Ammo",
        item_type: "Ammo",
        recipe_materials: [
            { name: "Metal Parts", count: 5 },
            { name: "Crude Explosives", count: 1 }
        ],
        drop_location: "“Major’s Footlocker” quest reward",
        description: "Ammo for Hullcracker. Aren’t listed as a separate item in the blueprint list inside the game.",
        grid_row: 2, grid_col: 6, sort_index: 16
    },
    {
        id: 17,
        name: "Anvil",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Mechanical Components", count: 5 },
            { name: "Simple Gun Parts", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Heavy ammo revolver.",
        grid_row: 2, grid_col: 7, sort_index: 17
    },
    {
        id: 18,
        name: "Anvil Splitter",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Legendary mod that splits one bullet into 4, basically creating a mid-range shotgun.",
        grid_row: 2, grid_col: 8, sort_index: 18
    },
    {
        id: 19,
        name: "Barricade Kit",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Mechanical Components", count: 1 }
        ],
        drop_location: "Random drop",
        description: "A placeable wall.",
        grid_row: 2, grid_col: 9, sort_index: 19
    },
    {
        id: 20,
        name: "Blaze Grenade",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Explosive Compound", count: 1 },
            { name: "Oil", count: 2 }
        ],
        drop_location: "Random drop",
        description: "A grenade that detonates on impact and covers everything around it in flames.",
        grid_row: 2, grid_col: 10, sort_index: 20
    },
    {
        id: 21,
        name: "Bobcat",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Advanced Mechanical Components", count: 3 },
            { name: "Light Gun Parts", count: 3 }
        ],
        drop_location: "Random drop during the Closed Gate event",
        description: "A quick-firing Epic SMG.",
        grid_row: 3, grid_col: 1, sort_index: 21
    },
    {
        id: 22,
        name: "Osprey",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Advanced Mechanical Components", count: 2 },
            { name: "Medium Gun Parts", count: 3 },
            { name: "Wires", count: 7 }
        ],
        drop_location: "Random drop",
        description: "The only true sniper rifle in the game. Uses medium ammo.",
        grid_row: 3, grid_col: 2, sort_index: 22
    },
    {
        id: 23,
        name: "Burletta",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Mechanical Components", count: 3 },
            { name: "Simple Gun Parts", count: 3 }
        ],
        drop_location: "“Industrial Espionage” quest reward",
        description: "Great Uncommon pistol. Pair it with a silencer for extra usefulness.",
        grid_row: 3, grid_col: 3, sort_index: 23
    },
    {
        id: 24,
        name: "Compensator II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Wires", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Per-shot dispersion is lowered by 40%, while max shot dispersion is lowered by 20%",
        grid_row: 3, grid_col: 4, sort_index: 24
    },
    {
        id: 25,
        name: "Compensator III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Wires", count: 8 }
        ],
        drop_location: "Random drop",
        description: "Per-shot dispersion is lowered by 60%, while max shot dispersion is lowered by 30%. It also damages your weapon 20% faster.",
        grid_row: 3, grid_col: 5, sort_index: 25
    },
    {
        id: 26,
        name: "Defibrillator",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Plastic Parts", count: 9 },
            { name: "Moss", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Let’s you quickly revive your fallen teammate.",
        grid_row: 3, grid_col: 6, sort_index: 26
    },
    {
        id: 27,
        name: "Equalizer",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Magnetic Accelerator", count: 3 },
            { name: "Complex Gun Parts", count: 3 },
            { name: "Queen Reactor", count: 1 }
        ],
        drop_location: "Harvester event reward",
        description: "Legendary beam rifle. Cracks the ARC armor extremely fast.",
        grid_row: 3, grid_col: 7, sort_index: 27
    },
    {
        id: 28,
        name: "Extended Barrel",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Wires", count: 8 }
        ],
        drop_location: "Random drop",
        description: "Increases bullet velocity by 25%, while increasing the vertical recoil by 15%",
        grid_row: 3, grid_col: 8, sort_index: 28
    },
    {
        id: 29,
        name: "Extended Light Mag II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Steel Spring", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Increases the mag capacity by 10 bullets.",
        grid_row: 3, grid_col: 9, sort_index: 29
    },
    {
        id: 30,
        name: "Extended Light Mag III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Steel Spring", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Increases the mag capacity by 15 bullets.",
        grid_row: 3, grid_col: 10, sort_index: 30
    },
    {
        id: 31,
        name: "Extended Medium Mag II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Steel Spring", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Increases the mag capacity by 8 bullets.",
        grid_row: 4, grid_col: 1, sort_index: 31
    },
    {
        id: 32,
        name: "Extended Medium Mag III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Steel Spring", count: 5 }
        ],
        drop_location: "",
        description: "Increases the mag capacity by 12 bullets.",
        grid_row: 4, grid_col: 2, sort_index: 32
    },
    {
        id: 33,
        name: "Extended Shotgun Mag II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Steel Spring", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Increases the mag capacity by 4 bullets.",
        grid_row: 4, grid_col: 3, sort_index: 33
    },
    {
        id: 34,
        name: "Extended Shotgun Mag III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Steel Spring", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Increases the mag capacity by 6 bullets.",
        grid_row: 4, grid_col: 4, sort_index: 34
    },
    {
        id: 35,
        name: "Remote Raider Flare",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Chemicals", count: 2 },
            { name: "Rubber Parts", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Allows you to bait or trick other Raiders by imitating the downed-state flare.",
        grid_row: 4, grid_col: 5, sort_index: 35
    },
    {
        id: 36,
        name: "Heavy Gun Parts",
        item_type: "Material",
        recipe_materials: [
            { name: "Simple Gun Parts", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Is used to craft Bettina and upgrade Anvil, Bettina, Il Toro, and Vulcano to higher weapon levels.",
        grid_row: 4, grid_col: 6, sort_index: 36
    },
    {
        id: 37,
        name: "Venator",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Advanced Mechanical Components", count: 2 },
            { name: "Medium Gun Parts", count: 3 },
            { name: "Magnet", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Medium ammo pistol. Shoots two shots at the same time while only wasting one bullet.",
        grid_row: 4, grid_col: 7, sort_index: 37
    },
    {
        id: 38,
        name: "Il Toro",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Mechanical Components", count: 5 },
            { name: "Simple Gun Parts", count: 6 }
        ],
        drop_location: "Random drop",
        description: "A hard-hitting shotgun.",
        grid_row: 4, grid_col: 8, sort_index: 38
    },
    {
        id: 39,
        name: "Jolt Mine",
        item_type: "Mine",
        recipe_materials: [
            { name: "Electrical Components", count: 1 },
            { name: "Battery", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Mine that stuns everyone for 2 seconds upon being triggered.",
        grid_row: 4, grid_col: 9, sort_index: 39
    },
    {
        id: 40,
        name: "Explosive Mine",
        item_type: "Mine",
        recipe_materials: [
            { name: "Explosive Compound", count: 1 },
            { name: "Sensors", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Pops up and deals 40 damage to everyone in a 7.5-meter radius.",
        grid_row: 4, grid_col: 10, sort_index: 40
    },
    {
        id: 41,
        name: "Jupiter",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Magnetic Accelerator", count: 3 },
            { name: "Complex Gun Parts", count: 3 },
            { name: "Queen Reactor", count: 1 }
        ],
        drop_location: "Harvester event reward",
        description: "Legendary bolt-action rifle that does good damage to ARCs.",
        grid_row: 5, grid_col: 1, sort_index: 41
    },
    {
        id: 42,
        name: "Light Gun Parts",
        item_type: "Material",
        recipe_materials: [
            { name: "Simple Gun Parts", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Used to upgrade Burletta and Bobcat.",
        grid_row: 5, grid_col: 2, sort_index: 42
    },
    {
        id: 43,
        name: "Lightweight Stock",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Duct Tape", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Epic stock mod that lets you draw your weapon extremely fast, while also increasing its recoil.",
        grid_row: 5, grid_col: 3, sort_index: 43
    },
    {
        id: 44,
        name: "Looting Mk. 3 (Safekeeper)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "This Epic augment allows you to store any item in your safepocket, including shields and weapons.",
        grid_row: 5, grid_col: 4, sort_index: 44
    },
    {
        id: 45,
        name: "Lure Grenade",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Speaker Component", count: 1 },
            { name: "Electrical Components", count: 1 }
        ],
        drop_location: "“Greasing Her Palms” quest reward",
        description: "A grenade that draws ARCs’ attention to itself. Can be used to distract them from you or to create trouble for other raiders.",
        grid_row: 5, grid_col: 5, sort_index: 45
    },
    {
        id: 46,
        name: "Medium Gun Parts",
        item_type: "Material",
        recipe_materials: [
            { name: "Simple Gun Parts", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Lets you upgrade Arpeggio, Osprey, Tempest, and Venator.",
        grid_row: 5, grid_col: 6, sort_index: 46
    },
    {
        id: 47,
        name: "Torrente",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Advanced Mechanical Components", count: 2 },
            { name: "Medium Gun Parts", count: 3 },
            { name: "Steel Spring", count: 6 }
        ],
        drop_location: "Random drop",
        description: "A light machine gun that shreds enemies to pieces in close range.",
        grid_row: 5, grid_col: 7, sort_index: 47
    },
    {
        id: 48,
        name: "Muzzle Brake II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Wires", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Decreases the horizontal and vertical recoil by 20%",
        grid_row: 5, grid_col: 8, sort_index: 48
    },
    {
        id: 49,
        name: "Muzzle Brake III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Wires", count: 8 }
        ],
        drop_location: "Random drop",
        description: "Decreases the horizontal and vertical recoil by 25%, while also increasing the damage done to the weapon by 20%",
        grid_row: 5, grid_col: 9, sort_index: 49
    },
    {
        id: 50,
        name: "Padded Stock",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Duct Tape", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Increases the ADS time, but reduces vertical and horizontal recoil by 15%, and reduces the per-shot dispersion by 20%. Also increases the equip and unequip time by 20%. Good if you run a single weapon loadout.",
        grid_row: 5, grid_col: 10, sort_index: 50
    },
    {
        id: 51,
        name: "Shotgun Choke II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Wires", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Reduces the bullet dispersion by 20%",
        grid_row: 6, grid_col: 1, sort_index: 51
    },
    {
        id: 52,
        name: "Shotgun Choke III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Wires", count: 8 }
        ],
        drop_location: "Random drop",
        description: "Reduces the bullet dispersion by 30%, but increases the damage rate by 20%",
        grid_row: 6, grid_col: 2, sort_index: 52
    },
    {
        id: 53,
        name: "Shotgun Silencer",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Wires", count: 8 }
        ],
        drop_location: "Random drop",
        description: "Reduces the shot loudness by 50%",
        grid_row: 6, grid_col: 3, sort_index: 53
    },
    {
        id: 54,
        name: "Showstopper",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 1 },
            { name: "Voltage Converter", count: 1 }
        ],
        drop_location: "Random drop",
        description: "A throwable Jolt Mine. Stuns raiders for 2 seconds and ARCs for 10 seconds.",
        grid_row: 6, grid_col: 4, sort_index: 54
    },
    {
        id: 55,
        name: "Silencer I",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Wires", count: 4 }
        ],
        drop_location: "Random drop",
        description: "Reduces the shot loudness by 20%",
        grid_row: 6, grid_col: 5, sort_index: 55
    },
    {
        id: 56,
        name: "Silencer II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Wires", count: 8 }
        ],
        drop_location: "Random drop",
        description: "Reduces the shot loudness by 40%",
        grid_row: 6, grid_col: 6, sort_index: 56
    },
    {
        id: 57,
        name: "Snap Hook",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Power Rod", count: 2 },
            { name: "Rope", count: 3 },
            { name: "Exodus Modules", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Clutches onto any surface and then swiftly drags you there.",
        grid_row: 6, grid_col: 7, sort_index: 57
    },
    {
        id: 58,
        name: "Stable Stock II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Duct Tape", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Reduces the recoil and dispersion recovery time by 35%",
        grid_row: 6, grid_col: 8, sort_index: 58
    },
    {
        id: 59,
        name: "Stable Stock III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Duct Tape", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Reduces the recoil and dispersion recovery time by 50%, increases the equip and unequip time by 20%",
        grid_row: 6, grid_col: 9, sort_index: 59
    },
    {
        id: 60,
        name: "Tagging Grenade",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Electrical Components", count: 1 },
            { name: "Sensors", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Marks raiders and ARCs with an eye icon, making them visible for 30 seconds.",
        grid_row: 6, grid_col: 10, sort_index: 60
    },
    {
        id: 61,
        name: "Tempest",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Advanced Mechanical Components", count: 3 },
            { name: "Medium Gun Parts", count: 3 },
            { name: "Canister", count: 3 }
        ],
        drop_location: "Random drop during Night Raids only",
        description: "Medium ammo, fast shooting auto rifle.",
        grid_row: 7, grid_col: 1, sort_index: 61
    },
    {
        id: 62,
        name: "Trigger Nade",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Crude Explosives", count: 2 },
            { name: "Processor", count: 1 }
        ],
        drop_location: "“Sparks Fly” quest reward",
        description: "Acts as a C4. Detonates upon pressing the button.",
        grid_row: 7, grid_col: 2, sort_index: 62
    },
    {
        id: 63,
        name: "Vertical Grip II",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mechanical Components", count: 2 },
            { name: "Duct Tape", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Reduces the vertical recoil by 30%",
        grid_row: 7, grid_col: 3, sort_index: 63
    },
    {
        id: 64,
        name: "Vertical Grip III",
        item_type: "Mod",
        recipe_materials: [
            { name: "Mod Components", count: 2 },
            { name: "Duct Tape", count: 5 }
        ],
        drop_location: "Random drop",
        description: "Reduces the vertical recoil by 40% and increases the ADS time by 30%",
        grid_row: 7, grid_col: 4, sort_index: 64
    },
    {
        id: 65,
        name: "Vita Shot",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Antiseptic", count: 2 },
            { name: "Syringe", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Restores 50 HP.",
        grid_row: 7, grid_col: 5, sort_index: 65
    },
    {
        id: 66,
        name: "Vita Spray",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Antiseptic", count: 3 },
            { name: "Canister", count: 1 }
        ],
        drop_location: "Random drop",
        description: "Restores 10 HP a second. Can heal up to 150 HP.",
        grid_row: 7, grid_col: 6, sort_index: 66
    },
    {
        id: 67,
        name: "Vulcano",
        item_type: "Weapon",
        recipe_materials: [
            { name: "Magnetic Accelerator", count: 1 },
            { name: "Heavy Gun Parts", count: 3 },
            { name: "Exodus Modules", count: 1 }
        ],
        drop_location: "Random drop during the Hidden Bunker event",
        description: "A semi-auto shotgun. It does less damage than Il Toro but compensates with its speed.",
        grid_row: 7, grid_col: 7, sort_index: 67
    },
    {
        id: 68,
        name: "Wolfpack",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Explosive Compound", count: 2 },
            { name: "Sensors", count: 2 }
        ],
        drop_location: "Random drop",
        description: "A powerful grenade that self-targets the closest ARCs. Deals huge damage. Throw it in the air, not to the ARC itself.",
        grid_row: 7, grid_col: 8, sort_index: 68
    },
    {
        id: 69,
        name: "Red Light Stick",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Chemicals", count: 3 }
        ],
        drop_location: "Random drop",
        description: "A stick that lights the area without giving away your position.",
        grid_row: 7, grid_col: 9, sort_index: 69
    },
    {
        id: 70,
        name: "Smoke Grenade",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Chemicals", count: 14 },
            { name: "Canister", count: 1 }
        ],
        drop_location: "Random drop",
        description: "A grenade that covers large area in smoke, making you barely visible for people and invisible for ARCs.",
        grid_row: 7, grid_col: 10, sort_index: 70
    },
    {
        id: 71,
        name: "Deadline",
        item_type: "Mine",
        recipe_materials: [
            { name: "Explosive Compound", count: 3 },
            { name: "ARC Circuitry", count: 2 }
        ],
        drop_location: "Random drop",
        description: "A powerful mine that explodes after 6 seconds. Does 1000 damage.",
        grid_row: 8, grid_col: 1, sort_index: 71
    },
    {
        id: 72,
        name: "Trailblazer",
        item_type: "Grenade",
        recipe_materials: [
            { name: "Explosive Compound", count: 1 },
            { name: "Synthesized Fuel", count: 1 }
        ],
        drop_location: "Random drop",
        description: "A grenade that releases a gas trail after being thrown, which you can then light up.",
        grid_row: 8, grid_col: 2, sort_index: 72
    },
    {
        id: 73,
        name: "Tactical Mk. 3 (Defensive)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Allows you to recharge your shields while running and also gives you an endless built-in shield recharge.",
        grid_row: 8, grid_col: 3, sort_index: 73
    },
    {
        id: 74,
        name: "Tactical Mk. 3 (Healing)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "When revived from being down, you get a healing cloud restoring 20 health per second over 10 seconds.",
        grid_row: 8, grid_col: 4, sort_index: 74
    },
    {
        id: 75,
        name: "Tactical Mk. 3 (Revival)",
        item_type: "Augment",
        recipe_materials: [
            { name: "Advanced Electrical Components", count: 2 },
            { name: "Processor", count: 3 }
        ],
        drop_location: "Random drop",
        description: "Restores 1 health every 5 seconds. When damage is taken, the effect is paused for 30 seconds.",
        grid_row: 8, grid_col: 5, sort_index: 75
    },
    {
        id: 76,
        name: "Yellow Light Stick",
        item_type: "Quick Use",
        recipe_materials: [
            { name: "Chemicals", count: 3 }
        ],
        drop_location: "Random drop",
        description: "A stick that lights the area without giving away your position.",
        grid_row: 8, grid_col: 6, sort_index: 76
    }
]

async function seed() {
    console.log('🌱 Seeding enriched blueprints...')

    for (const bp of blueprints) {
        const { error } = await supabase
            .from('blueprints')
            .upsert({
                ...bp,
                recipe_materials: bp.recipe_materials // JSONB
            }, { onConflict: 'id' })

        if (error) {
            console.error(`Error inserting ${bp.name}:`, error)
        } else {
            // console.log(`Upserted ${bp.name}`)
        }
    }

    console.log('✅ Seeding complete!')
}

seed().catch(console.error)
