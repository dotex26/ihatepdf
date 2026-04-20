import { useEffect } from 'react';

interface MetadataParams {
  title?: string;
  description?: string;
}

export const useMetadata = ({ title, description }: MetadataParams) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} - ProTools`;
    } else {
      document.title = "ProTools - 200+ Tools. Zero Cost. One App.";
    }

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);
};
