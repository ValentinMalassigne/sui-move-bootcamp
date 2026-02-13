module quentin:enum;


// peut avoir store, copy, drop
enum Status  has store, copy, drop {
    Success(u64),
    NotFound(code: u64, reason: String),
    NotAuthorized(code: u64, reason: String),
}

fun test(status: Status) : Status {
    match status {
        Status::Success(code) => {
            // do something
        },
        Status::NotFound (code, reason ) => {
            
        }
        _ => {
            abort
        }
    }
}

