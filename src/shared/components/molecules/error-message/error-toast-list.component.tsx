const ErrorToastListComponent = (errorList: string[]) => {
  const dictionaryTextNotAllowed = ["detail", "code"];

  const dictionaryCleanText: Record<string, string> = {
    "detail.0.": "",
    auxiliaryCode: "Código Autorización del Item",
  };

  const cleanMessage = (message: string): string => {
    const isCleanMessage = !dictionaryTextNotAllowed.some((texto) =>
      message?.toLowerCase().includes(texto)
    );

    if (isCleanMessage) return message;

    let cleanedMessage = message;

    Object.entries(dictionaryCleanText).forEach(([key, value]) => {
      cleanedMessage = cleanedMessage.replaceAll(key, value);
    });

    return cleanedMessage;
  };

  return (
    <ul className="list-disc pl-4">
      {errorList.map((errorMessage, idx) => (
        <li key={idx}>{cleanMessage(errorMessage)}</li>
      ))}
    </ul>
  );
};

export default ErrorToastListComponent;
