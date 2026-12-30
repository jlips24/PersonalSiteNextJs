"use client"

import { useEffect } from "react"
import Link from "next/link"

export default function Navbar() {
    useEffect(() => {
        require('bootstrap/dist/js/bootstrap.min.js')
      })
    return (
        <nav className="navbar navbar-expand-lg navbar-dark">
            <div className="container-fluid">
            <Link className="navbar-brand text-secondary fw-lighter" href="/">J L</Link>
            <button className="navbar-toggler navbar-toggler-primary" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon text-secondary"></span>
            </button>
                <div className="collapse navbar-collapse " id="navbarNav">
                <ul className="navbar-nav ms-auto w-100 justify-content-end">
                    <li className="nav-item">
                        <Link className="nav-link text-secondary" aria-current="page" href="/">Home</Link>
                    </li>
                    <li className="nav-item">
{/*                         <a className="nav-link text-secondary" href="/blog">Blog</a> */}
                        <a className="nav-link text-secondary" href="https://tinkerteq.com" target="_blank">Blog</a>
                    </li>
                </ul>
            </div>
            </div>
        </nav>
    )
}
