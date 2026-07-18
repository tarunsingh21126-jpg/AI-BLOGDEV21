import { useState } from 'react'

function NAVBAR() {
    return(
        <nav class="bg-blue-600 p-4 text-white flex justify-between">
        <div>
            <h1 class="text-3xl font-bold">
                AI BLOG GENERATOR
            </h1>
        </div>
        <div>
            <a href="#" class="text-white hover:underline">LOGOUT</a>
        </div>
    </nav>
    )
}

export default NAVBAR