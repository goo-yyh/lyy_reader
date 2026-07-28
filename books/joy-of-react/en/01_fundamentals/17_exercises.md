# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.05-component-exercises

## Extract components

Let's practice creating components! In the exercises below, you'll be given a chunk of JSX, and your mission is to refactor the code so that it uses a component.

### Building a CRM

Let's suppose we're building CRM? software.

We've written the markup to display the contact information for 3 contacts, but there's an awful lot of repetition involved. Let's create a new component, `ContactCard`, and use that component for each of the 3 contacts.

**Acceptance Criteria:**

- A brand-new
  
  ContactCard
  
  component should be created and used for each of the 3 contact cards
- Props should be created for any bits of information that vary from card to card.

> What the dl?
>
> The `<dl>` HTML tag is fairly obscure, but a super worthwhile tag!
>
> It stands for “Description List”, and it's intended to be used to display key/value pairs. For example, many e-commerce platforms will display product details in this format:
>
> ![Screenshot of the “product details” section on Amazon, describing the physical attributes of a book](../../images/01_fundamentals_17_01_screenshot_of_the_product_details_section_on_amazon_describing_the_physical_attr.png)
>
> [Learn more about this tag on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl)

**Solution:**

> Video skipped.

In this video, we mention that there are ways to dynamically change the rendered tag. This is known as “polymorphism”, and we learn all about it in Module 4.

> Solution code
>

>
> ```jsx
> function ContactCard({ name, job, email }) {
>   return (
>     <li className="contact-card">
>       <h2>{name}</h2>
>       <dl>
>         <dt>Job</dt>
>         <dd>{job}</dd>
>         <dt>Email</dt>
>         <dd>{email}</dd>
>       </dl>
>     </li>
>   );
> }
>
> function App() {
>   return (
>     <ul>
>       <ContactCard
>         name="Sunita Kumar"
>         job="Electrical Engineer"
>         email="sunita.kumar@acme.co"
>       />
>       <ContactCard
>         name="Henderson G. Sterling II"
>         job="Receptionist"
>         email="henderson-the-second@acme.co"
>       />
>       <ContactCard
>         name="Aoi Kobayashi"
>         job="President"
>         email="kobayashi.aoi@acme.co"
>       />
>     </ul>
>   );
> }
>
> export default App;
> ```
