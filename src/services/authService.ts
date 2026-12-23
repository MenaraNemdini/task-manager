import type { AuthSession } from "../types/auth";

const DELAY_MS =600; //fake network delay
//demo credentials only. NOT secret and not real passwords.
//a real app would check these on a server, never in the browser.
const DEMO_USERNAME= "demo";
const DEMO_PASSWORD= "demo1234";

const wait =  (ms: number) =>
    new Promise <void>((resolve)=> setTimeout (resolve,ms));

export async function loginRequest(
    username:string,
    password: string
): Promise <AUthSession> {
    await wait (DELAY_MS);

    if(username !==DEMO_USERNAME || password !== DEMO_PASSWORD){
        throw new Error ("Incorrect username or password.");
    }

    // A made up token that stand in for the one a real server would send back
    return {token: 'fake-token-${Date.now()}', username};
}
