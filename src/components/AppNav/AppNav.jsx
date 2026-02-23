function AppNav({navItems,handleNavClick}) {

  return (
    <nav>
    {/* {console.log(navItems[0]["label"])} */}
      {navItems.map((section) => (
        <a style = {{margin:"10px"}} onClick={handleNavClick}>{section["label"]}</a>
        ))
      }
    </nav>
  )
}3

export default AppNav;
