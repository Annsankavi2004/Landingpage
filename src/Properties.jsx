function Properties(Ann) {
    const addition = (A,B) => {
        const result = A+B 
        return result;
    }


    const addition2 = function(C,D) {
        return C+D;
    }

    return (
        <>
        <h1>Hi {Ann.name}{"  "} {Ann.content}</h1>

        <p>A+B = {addition(30,15)}</p>
        <p>C+D = {addition2(30,15)}</p>        
        
        
        </>
    )
}

export default Properties;