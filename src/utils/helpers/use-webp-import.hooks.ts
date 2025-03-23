import { useEffect, useState } from 'react';

const useWebpImport = (imageName?: string) => {
  const [webpImageurl, setWebpImageurl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>();

  useEffect(() => {
    if (imageName) {
      setLoading(true);
      const importWebpImage = async (): Promise<void> => {
        try {
          const webpImageModule = await import(`@assets/images/${imageName}.webp`);
          const webpImageUrl = webpImageModule.default;
          setWebpImageurl(webpImageUrl);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      };
      importWebpImage();
    }
  }, [imageName]);

  return { error, loading, webpImageurl };
};

export default useWebpImport;
