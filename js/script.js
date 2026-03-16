async function httpRequest(reqURL,reqMethod,reqItem) {
    let reqBody = {};
    if(reqMethod === "GET" || reqMethod === "DELETE"){
        reqBody ={
            method:reqMethod
        };
    }
    else if(reqMethod === "POST" || reqMethod === "PUT"){
        reqBody = {
            method:reqMethod,
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(reqItem)
    };
    
}
try{
    let response =await fetch(reqURL,reqBody);
    if(!response.ok){
        throw new Error("HTTP error! Status: " + response.status);
        }
    let jsonResponse = await response.json();
    return jsonResponse;
}catch(error){
    console.error("Error:",error);
}
}
    