module basic_move::basic_move;

use std::string::String;

#[test_only]
use sui::test_scenario;

public struct Hero has key, store {
    id: object::UID,
    name: String,
    // insignificantWeapon: InsignificantWeapon,
    // weapon: Weapon,
}

public struct InsignificantWeapon has drop, store {
    power: u8,
}

public struct Weapon has store {
    power: u8,
}

public fun mint_hero(name: String, ctx: &mut TxContext): Hero {
    // let insignificantWeapon = InsignificantWeapon { power };
    // let weapon = Weapon { power };

    // let insignificantWeapon2 = InsignificantWeapon { power };
    // let weapon2 = Weapon { power };

    Hero { 
        id: object::new(ctx),
        name: name,
        // insignificantWeapon: insignificantWeapon,
        // weapon: weapon
    }
}

public fun create_insignificant_weapon(power: u8): InsignificantWeapon {
    InsignificantWeapon { power }
}

#[test]
fun test_mint() {
    let mut test = test_scenario::begin(@0xAAA);
    let hero = mint_hero("Batman", test.ctx());
    assert!(hero.name == "Batman", 013);

    let hero2 = Hero { name: "robin", id: object::new(test.ctx()) };
    
    let Hero {
        id,
        name: _,
    } = hero;
    object::delete(id);

    let Hero {
        id,
        name: _,
    } = hero2;
    object::delete(id);
    
    test.end();
}

#[test]
fun test_drop_semantics() {}
