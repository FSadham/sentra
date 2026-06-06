

import Swal from "sweetalert2";
import type { SweetAlertResult } from "sweetalert2";

export type ConfirmDialogOptions = {
  title?: string;
  text?: string;
  confirmText?: string;
  denyText?: string;
  cancelText?: string;
  showConfirm?: boolean;
  showDeny?: boolean;
  showCancel?: boolean;
  showSuccess?: boolean; // ✅ تحكم في عرض رسالة النجاح
  successMessage?: string; // ✅ رسالة نجاح مخصصة
  onConfirm?: (payload?: any) => Promise<any> | any;
  onDeny?: (payload?: any) => Promise<any> | any;
  onCancel?: (payload?: any) => any;
  onError?: (err: any) => any;
  payload?: any;
};

export const ConfirmDialog = (defaults: ConfirmDialogOptions = {}) => {
  const showDialog = (overrides: Partial<ConfirmDialogOptions> = {}) => {
    const opts: ConfirmDialogOptions = { ...defaults, ...overrides };

    Swal.fire({
      title: opts.title ?? "Are you sure?",
      text: opts.text ?? "Do you want to proceed?",
      icon: "warning",
      showCancelButton: Boolean(opts.showCancel ?? true),
      showDenyButton: Boolean(opts.showDeny ?? false),
      showConfirmButton: Boolean(opts.showConfirm ?? true),
      confirmButtonColor: "#3085d6",
      denyButtonColor: "#f6c23e",
      cancelButtonColor: "#d33",
      confirmButtonText: opts.confirmText ?? "Confirm",
      denyButtonText: opts.denyText ?? "Another Action",
      cancelButtonText: opts.cancelText ?? "Close",
      focusCancel: true,
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed) {
        if (opts.onConfirm) {
          Promise.resolve(opts.onConfirm(opts.payload))
            .then(() => {
              if (opts.showSuccess) {
                Swal.fire(
                  "Success!",
                  opts.successMessage || "Operation completed successfully.",
                  "success"
                );
              }
            })
            .catch((err) => {
              if (opts.onError) opts.onError(err);
              Swal.fire(
                "Error!",
                err?.message || "Something went wrong!",
                "error"
              );
            });
        }
      } else if (result.isDenied) {
        if (opts.onDeny) {
          Promise.resolve(opts.onDeny(opts.payload)).catch((err) => {
            if (opts.onError) opts.onError(err);
            Swal.fire(
              "Error!",
              err?.message || "Something went wrong!",
              "error"
            );
          });
        }
      } else if (result.isDismissed) {
        if (opts.onCancel) opts.onCancel(opts.payload);
      }
    });
  };

  return { showDialog };
};
