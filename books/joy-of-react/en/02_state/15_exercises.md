# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/04.04-exercises

## Controlled Country Picker

The “Big List O’ Countries” select is a staple of e-commerce sites. Let's build one!

Using the data provided in the `COUNTRIES` object, create a `<select>` tag with options for every country. Bind this `<select>` tag to the provided `country` state variable.

**Acceptance Criteria:**

- Use the
  
  COUNTRIES
  
  constant to dynamically generate the set of
  
  <option>
  
  elements.
  
  - In order to map over an object, you'll need to use something like
    
    Object.keys()
    
    or
    
    Object.entries()
- There should be a "blank" option, selected by default. It shouldn't default to the first country in the list.
- The indicator at the bottom should update when the user changes their selected country.
- No warnings in the dev console

> Controversial Countries
>
> The world is a big and complex place, and not everyone agrees on whether certain regions are countries or not.
>
> These sorts of geo-political considerations are *wayyy* above my head, and so I've outsourced this calculation. I'm relying on [ISO country codes](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) to make the determination for me.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
>
> import { COUNTRIES } from './data';
>
> const countryNames = Object.entries(COUNTRIES);
>
> function App() {
>   const [
>     country,
>     setCountry,
>   ] = React.useState('');
>
>   return (
>     <form>
>       <fieldset>
>         <legend>Shipping Info</legend>
>         <label htmlFor="country">
>           Country:
>         </label>
>         <select
>           required
>           id="country"
>           name="country"
>           value={country}
>           onChange={event => {
>             setCountry(event.target.value)
>           }}
>         >
>           <option value="">— Select Country —</option>
>           <optgroup label="Countries">
>             {countryNames.map(([id, label]) => {
>             return (
>               <option value={id} key={id}>
>                 {label}
>               </option>
>             );
>           })}
>           </optgroup>
>         </select>
>       </fieldset>
>
>       <p className="country-display">
>         Selected country: {COUNTRIES[country]}
>       </p>
>
>       <button>Submit</button>
>     </form>
>   );
> }
>
> export default App;
> ```
