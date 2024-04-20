namespace Conscea_Api.Services.Exceptions;
public class DuplicateKeyException<TEntityType> : Exception {
    public DuplicateKeyException(TEntityType entityWithKey, 
            Func<TEntityType, string> toStringCallback) : 
            base($"Key already taken by \"{toStringCallback(entityWithKey)}\"")
    {return;}
}
