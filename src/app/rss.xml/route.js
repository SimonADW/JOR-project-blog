import { getBlogPostList } from "@/helpers/file-helpers";
import { NextResponse } from "next/server";
import RSS from 'rss';

export async function GET() {
	const posts = await getBlogPostList();
	
	// Create a feed with required metadata
	const feed = new RSS({
		title: "Bits & Bytes",
		description: "Cool Frontend Stuff",
		site_url: "http://localhost:3000/",
		feed_url: "http://localhost:3000/rss.xml",
		language: "en",	
		pubDate: new Date("2025-09-15")		
	});

	posts

	posts.map((post)=> {
		feed.item({
			title: post.title,
			description: post.abstract,
			url: `http://localhost:3000/${post.slug}`,
			date: post.publishedOn,
		})
	})

	const xml = feed.xml({ indent: true });

	const response = new NextResponse(xml, {
		headers: {
			'ContentType': 'application/xml'
		}
	})
	response.cookies.set("did-get-rss", "true");
	return response;
}
