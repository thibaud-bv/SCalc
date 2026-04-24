# A simple calculator, with stripe payment, message through websockets, account registration and permissions.

Mostly backend stuff!


# Stuff for binary permissions ->

## binary operators
```
0000 0100 | 0001 0000 = 0001 0100
0000 0001 | 0000 0001 = 0000 0001

0001 0111 & 0000 0100 = 0001 0100
0001 0111 & 1000 0000 = 0000 0000

~0001 0111 = 1110 1000
~0000 0000 = 1111 1111
```

## examples

```
current_permissions = 1110 1101
permission_for_stuff = 0000 0001
new_permissions = current_permissions & ~permission_for_stuff
                = 1110 1101 & ~0000 0001
                = 1110 1101 & 1111 1110
                = 1110 1100
-> permission for stuff got removed

has_permission_for_stuff = (current_permissions & permission_for_stuff) !== 0000 0000
                        = (1110 1101 & 0000 0001) !== 0000 0000
                        = 0000 0001 !== 0000 0000
                        = true
```