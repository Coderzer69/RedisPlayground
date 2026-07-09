const client = require("./client");

async function init (){
    // await client.set("mgs:4","hey Urvish ")
    // await client.expire("mgs:3", 5);
    const result = await client.get("mgs:3");
    console.log("RESULT ->",result );
}
init();