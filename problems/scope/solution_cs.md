# Správně!

```text
orange
apple
```

Podmínka čte vnější proměnnou `fruit`, jejíž hodnota je `'apple'`. Uvnitř bloku deklaruje `const fruit = 'orange'` jinou proměnnou se stejným jménem. První výpis čte tuto vnitřní proměnnou. Za uzavírací závorkou čte druhý výpis opět vnější proměnnou, která má stále hodnotu `'apple'`.

Co vypíše první řádek, když odstraníte vnitřní deklaraci? Vyzkoušejte to. Oba řádky vypíšou `apple`, protože teď oba čtou vnější proměnnou.

Pokračovat můžete kurzem **Functional JavaScript**:

```bash
npm install -g functional-javascript-workshop
```
