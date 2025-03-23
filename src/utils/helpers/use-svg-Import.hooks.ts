import { useEffect, useState } from 'react';

const useSvgImport = (iconName?: string) => {
  const [stringImage, setStringImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>();

  useEffect(() => {
    if (iconName) {
      setLoading(true);
      const importSvgIcon = async (): Promise<void> => {
        try {
          const iconModule = await import(`@assets/icons/${iconName}.svg`);
          const icon = iconModule.default.src;
          setStringImage(icon);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      };
      importSvgIcon();
    }
  }, [iconName]);

  return { error, loading, SvgIcon: stringImage };
};

export default useSvgImport;
