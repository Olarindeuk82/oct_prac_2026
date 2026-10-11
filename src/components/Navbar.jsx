

const Navbar = () => {
  return (
    <div>
         <header>
        <nav class="navbar navbar-expand-lg bg-white py-3 fixed-top">

            <div class="container-fluid px-md-5">


                <a class="navbar-brand" href="#">
                   <img src="https://www.iconpacks.net/icons/3/free-mixlr-logo-icon-9338.png" style={{ width: '40px' }} alt="" />
                </a>

                {/* <!-- Mobile Component: Hamburger Button Toggle --> */}
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mixlrNavbar"
                    aria-controls="mixlrNavbar" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>


                <div class="collapse navbar-collapse" id="mixlrNavbar">


                    <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
                        <li class="nav-item"><a class="nav-link mixlr-link" href="#">Solutions</a></li>
                        <li class="nav-item"><a class="nav-link mixlr-link" href="#">Use cases</a></li>
                        <li class="nav-item"><a class="nav-link mixlr-link" href="#">Customers</a></li>
                        <li class="nav-item"><a class="nav-link mixlr-link" href="#">Listen</a></li>
                        <li class="nav-item"><a class="nav-link mixlr-link" href="#">Pricing</a></li>
                        <li class="nav-item"><a class="nav-link mixlr-link me-lg-4" href="#">Login</a></li>
                    </ul>


                    <div class="d-flex align-items-center justify-content-center">
                        <a href="#" class="btn mixlr-btn d-flex align-items-center gap-2">
                            <i class="fa-solid fa-circle-plus plus-icon"></i>
                            <span>Get started free</span>
                        </a>
                    </div>

                </div>

            </div>
        </nav>
    </header>
    </div>
  )
}

export default Navbar