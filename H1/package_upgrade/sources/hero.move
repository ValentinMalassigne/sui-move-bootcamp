module package_upgrade::hero;

use std::string::String;

use sui::dynamic_field as df;
use sui::dynamic_object_field as dof;
use sui::package;

use sui::coin::Coin;
use sui::sui::SUI;
use package_upgrade::hero_version::HeroVersion;

const EInsufficientPayment: u64 = 1;
const EUseMintHeroV2Instead: u64 = 2;

const HERO_PRICE: u64 = 5_000_000_000;  // 5 SUI

public struct HERO() has drop;

/// Hero NFT
public struct Hero has key, store {
    id: UID,
    health: u64,
    stamina: u64,
}

fun init(otw: HERO, ctx: &mut TxContext) {
    package::claim_and_keep(otw, ctx);
}

/// Anyone can mint a hero.
/// Hero starts with 100 health and 10 stamina.
public fun mint_hero(version: &HeroVersion, ctx: &mut TxContext) {
    abort EUseMintHeroV2Instead
}

public fun mint_hero_v2(
    version: &HeroVersion,
    payment: Coin<SUI>,
    ctx: &mut TxContext,
) {
    version.check_is_valid();
    assert!(payment.value() >= HERO_PRICE, EInsufficientPayment);
    transfer::public_transfer(payment, ctx.sender());
    let hero = Hero { id: object::new(ctx), health: 100, stamina: 10 };
    transfer::transfer(hero, ctx.sender());
}

#[test_only]
public fun uid_mut_for_testing(self: &mut Hero): &mut UID {
    &mut self.id
}

