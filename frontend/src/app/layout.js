import './globals.css'

export const metadata = {
  title: 'Engagement Rings - Product Listing',
  description: 'Beautiful engagement rings collection',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-avenir">
        {children}
      </body>
    </html>
  )
}