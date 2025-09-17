import React from 'react'
import style from './not-found.module.css'

export function generateMetadata() {
	
  return {
    title: `404 – Page Not Found`,
    description: "Sorry, the page you are looking for does not exist."
  };
}

function notFound() {
	return (
		<main className={style.notFoundMain}>
			<div>
				<h1>Four `o four! - Page not found 😱</h1>
				<p>Sorry, nothing here</p>

			</div>
		</main>
	)
}

export default notFound;