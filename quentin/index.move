module quentin::index;

public struct HeroCreated has copy, drop {
    id: ID,
}

public struct Hero has key, store {
    id: UID,
    hp: u8,
}

public fun new(ctx: &mut TxContext): Hero {
    let hero: Hero = Hero (
        id: object::new(ctx),
        hp: 100,
    );

    sui::event::mint(event : HeroCreated {
        id: object::id(&hero)
    });

    hero
}