export const ProductCard = ({name, age, userLocation}) => {
    // console.log(insof)
    return (
        <div>
            <h1>{name}</h1>
            <p>{age}</p>
            <p>{userLocation.city}</p>
        </div>
    )
}