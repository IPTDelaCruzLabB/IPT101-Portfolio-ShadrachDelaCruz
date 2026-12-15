console.log("1. [Sync] Taking a order...");
console.log("2. [Sync] Preparing customer's A cofee...");
setTimeout(() => {
    console.log("4. [Async Callback] Customer A cofee is ready after 2 seconds...");
}, 2000);
console.log("3. [Sync] Taking Custoomer's 8 order right away...");