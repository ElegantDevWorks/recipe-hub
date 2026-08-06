import * as AlertDialog from "@radix-ui/react-alert-dialog";

const DeleteConfirmation = ({
  open,
  setOpen,
  onDelete,
  title = "Delete Recipe",
  description = "This action cannot be undone. This will permanently delete the recipe.",
}) => {
  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Portal>

        <AlertDialog.Overlay className="fixed inset-0 bg-black/50" />

        <AlertDialog.Content className="fixed left-1/2 top-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl">

          <AlertDialog.Title className="text-xl font-semibold">
            {title}
          </AlertDialog.Title>

          <AlertDialog.Description className="mt-3 text-gray-600">
            {description}
          </AlertDialog.Description>

          <div className="mt-8 flex justify-end gap-3">

            <AlertDialog.Cancel asChild>
              <button className="rounded-lg border px-5 py-2 hover:bg-gray-100">
                Cancel
              </button>
            </AlertDialog.Cancel>

            <AlertDialog.Action asChild>
              <button
                onClick={onDelete}
                className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </AlertDialog.Action>

          </div>

        </AlertDialog.Content>

      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default DeleteConfirmation;