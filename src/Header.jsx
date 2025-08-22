function Header({cityname, dayTime}) {
    return(
        <>
        <h1 className={`text-4xl flex justify-center font-semibold ${dayTime ? "text-gray-800" : "text-white"}`}>{cityname}</h1>
        </>
    );
}   
export default Header;
   
