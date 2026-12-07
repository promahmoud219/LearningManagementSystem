


// what i learnt from styling 
1. **Auto-fit:** Removes empty columns, allowing existing items to expand and fill the available space.
2. **Auto-fill:** Keeps empty columns, preserving the grid structure even when the number of items decreases.
3. **Pattern:**
   ```
   grid-template-columns: repeat(
       auto-fit,
       minmax(min(300px, 100%), 1fr)
   );
   ```
4. `repeat()` automatically creates as many columns as possible.
5. `minmax()` defines the minimum and maximum column sizes; `min()` prevents overflow on smaller screens.