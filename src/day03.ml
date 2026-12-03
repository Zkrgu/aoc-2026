let rec read_input acc = 
    try
        let ic = input_line stdin in
        let list = ic |> String.to_seq |> List.of_seq in
        read_input (list :: acc);
    with End_of_file -> List.rev(acc);;

let part1 data =
    List.mapi (fun y row ->
        row |> List.mapi (fun x cell ->
            if cell == '#' then
                List.init (Int.min ((List.length data) - y - 1) ((List.length row) - x - 1)) (fun i -> i+1)
                |> List.map ( fun dx ->
                    let other_row = List.nth data (y+dx) in
                    if '#' == List.nth row (x + dx) &&
                    '#' == List.nth other_row x &&
                    '#' == List.nth other_row (x + dx) then 1 else 0
                ) |> List.fold_left ( + ) 0
            else 0
        )
        |> List.fold_left ( + ) 0
    ) data
    |> List.fold_left ( + ) 0

let part2 data =
    List.mapi (fun y row ->
        row |> List.mapi (fun x cell ->
            if cell == '#' then
                List.init (Int.min ((List.length data) - y - 1) ((List.length row) - x - 1)) (fun i -> i+1)
                |> List.map ( fun dx ->
                    List.init (Int.min ((List.length data) - y - dx) (x+1)) (fun i -> i) |> List.map ( fun dy ->
                        let ur_row = List.nth data (y+dy) in
                        let ll_row = List.nth data (y+dx) in
                        let lr_row = List.nth data (y+dx+dy) in
                        if '#' == List.nth ur_row (x + dx) &&
                        '#' == List.nth lr_row (x + dx - dy) &&
                        '#' == List.nth ll_row (x - dy) then 1 else 0
                    ) |> List.fold_left ( + ) 0
                ) |> List.fold_left ( + ) 0
            else 0
        ) |> List.fold_left ( + ) 0
    ) data
    |> List.fold_left ( + ) 0

let () =
    let data = read_input [] in
    let p1 = part1 data in
    let p2 = part2 data in
    Printf.printf "%d\n%d\n" p1 p2;
