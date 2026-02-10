import json

try:
    with open('cameras.json', 'r') as f:
        data = json.load(f)
    
    features = data.get('features', [])
    print(f"Total features: {len(features)}")
    
    counties = set()
    matches = []
    
    for feat in features:
        attrs = feat.get('attributes', {})
        county = attrs.get('county', 'Unknown')
        counties.add(county)
        
        loc = attrs.get('location', '').lower()
        if any(x in loc for x in ['thomas', 'solomon', '235', '246', 'great mills', 'pegg', 'cedar point']):
            matches.append(attrs)
            
    print("Counties found:", sorted(list(counties)))
    print("\nMatches:")
    for m in matches:
        print(f"ID: {m.get('OBJECTID')} | Loc: {m.get('location')} | URL: {m.get('url')}")

except Exception as e:
    print(f"Error: {e}")
