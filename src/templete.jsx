function Templetes(){
const name="Ann";
const age=21;
const content=`My name is ${name} & my age is ${age}`;

    return(


        <>
        <h1 className="bg-primary text-black">
            {content}
        </h1>
        
        </>
    );
}
export default Templetes;