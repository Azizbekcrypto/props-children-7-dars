export const MainLayout = ({children}) => {
    return (
        <>
        <header>Header</header>
        <main>{children}</main>
        <header>Footer</header>
        </>
    )
}