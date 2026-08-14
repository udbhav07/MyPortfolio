import { useEffect } from 'react'

// Keeps the tab title and meta description matched to the current route.
//
// index.html carries the home page's title/description statically, because a
// crawler that never runs JavaScript sees only that file. This hook updates
// those same two tags once React is running, so moving between routes doesn't
// leave the previous page's title in the tab or in a bookmark.
//
// It assigns document.title rather than rendering a <title> element: the
// document's title is the FIRST <title> in the head, so appending a second one
// would silently do nothing while index.html's tag is still there.
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title

    const descriptionTag = document.querySelector('meta[name="description"]')
    if (descriptionTag) descriptionTag.setAttribute('content', description)
  }, [title, description])
}
