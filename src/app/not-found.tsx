import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export default function NotFound() {
  const notFoundImage = PlaceHolderImages.find(p => p.id === '404-image');
  
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center text-center px-4">
      <div className="space-y-6">
        {notFoundImage && (
            <Image 
                src={notFoundImage.imageUrl} 
                alt={notFoundImage.description}
                width={300}
                height={200}
                className="mx-auto rounded-lg"
                data-ai-hint={notFoundImage.imageHint}
            />
        )}
        <h1 className="font-headline text-6xl font-bold text-primary">404</h1>
        <h2 className="font-headline text-3xl font-bold">Page Not Found</h2>
        <p className="max-w-md mx-auto text-muted-foreground">
          Oops! The page you are looking for does not exist. It might have been moved or deleted.
        </p>
        <div>
          <Button asChild size="lg">
            <Link href="/">Return to Homepage</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
