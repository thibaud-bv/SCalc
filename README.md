## binary operators

0000 0100 | 0001 0000 = 0001 0100
0000 0001 | 0000 0001 = 0000 0001

0001 0111 & 0000 0100 = 0001 0100
0001 0111 & 1000 0000 = 0000 0000

~0001 0111 = 1110 1000
~0000 0000 = 1111 1111


## examples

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

## stripe.controller.ts createSubscription



# TODO

- DTO **DONE**
  - presenter
  - classvalidator **DONE**
- repository custom, **DONE**
- service supprimé, usecase à la place **DONE**
- errors **DONE**
- structures *continuellement en cours*
- interfaces dans ports **DONE**